import { describe, expect, it } from 'vitest';
import { getIsBlockedFromReq, getUserAgentFromReq, withShieldGetServerSideProps } from '../src/pages';

describe('pages helpers', () => {
  it('getUserAgentFromReq reads from object headers', () => {
    const req = { headers: { 'user-agent': 'GPTBot' } };
    expect(getUserAgentFromReq(req as any)).toBe('GPTBot');
  });

  it('getUserAgentFromReq reads from Headers', () => {
    const h = new Headers({ 'user-agent': 'Claude-Web' });
    const req = { headers: h };
    expect(getUserAgentFromReq(req as any)).toBe('Claude-Web');
  });

  it('getIsBlockedFromReq supports options', () => {
    const req = { headers: { 'user-agent': 'Claude-Web' } };
    expect(getIsBlockedFromReq(req as any)).toBe(true);
    expect(getIsBlockedFromReq(req as any, { allowBots: ['Claude-Web'] })).toBe(false);
  });

  it('withShieldGetServerSideProps merges aiShield into props', async () => {
    const gssp = withShieldGetServerSideProps(async () => {
      return { props: { hello: 'world' as const } };
    });

    const res = await gssp({
      req: { headers: { 'user-agent': 'GPTBot' } }
    } as any);

    expect('props' in res).toBe(true);
    if ('props' in res) {
      const props = await Promise.resolve(res.props);
      expect(props.hello).toBe('world');
      expect(props.aiShield?.isBlocked).toBe(true);
    }
  });

  it('withShieldGetServerSideProps passes through redirect', async () => {
    const gssp = withShieldGetServerSideProps(async () => {
      return {
        redirect: { destination: '/x', permanent: false }
      };
    });

    const res = await gssp({ req: { headers: { 'user-agent': 'GPTBot' } } } as any);
    expect('redirect' in res).toBe(true);
    if ('redirect' in res) {
      expect(res.redirect.destination).toBe('/x');
    }
  });

  it('withShieldGetServerSideProps passes through notFound', async () => {
    const gssp = withShieldGetServerSideProps(async () => {
      return { notFound: true };
    });

    const res = await gssp({ req: { headers: { 'user-agent': 'GPTBot' } } } as any);
    expect('notFound' in res).toBe(true);
  });
});

