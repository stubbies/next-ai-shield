import type { IncomingMessage } from 'node:http';
import type {
  GetServerSideProps,
  GetServerSidePropsContext,
  GetServerSidePropsResult
} from 'next';
import { isAIBot, type AIBotDetectionOptions } from './lib/detect';

export type AiShieldInfo = {
  isBlocked: boolean;
};

export type AiShieldPageProps = {
  aiShield?: AiShieldInfo;
};

type HeadersLike =
  | Headers
  | {
      [key: string]: string | string[] | undefined;
    };

type ReqLike =
  | IncomingMessage
  | {
      headers?: HeadersLike;
    }
  | null
  | undefined;

function readHeaderValue(headers: HeadersLike | undefined, key: string): string | null {
  if (!headers) return null;

  // Fetch Headers
  if (typeof (headers as Headers).get === 'function') {
    return (headers as Headers).get(key);
  }

  // Node/Next headers objects are typically lowercased.
  const obj = headers as Record<string, string | string[] | undefined>;
  const v = obj[key] ?? obj[key.toLowerCase()];
  if (!v) return null;
  return Array.isArray(v) ? v[0] ?? null : v;
}

export function getUserAgentFromReq(req: ReqLike): string | null {
  const headers = (req as any)?.headers as HeadersLike | undefined;
  return readHeaderValue(headers, 'user-agent');
}

export function getIsBlockedFromReq(req: ReqLike, options?: AIBotDetectionOptions): boolean {
  return isAIBot(getUserAgentFromReq(req), options);
}

function mergeAiShieldProps<P extends Record<string, any>>(
  props: P,
  isBlocked: boolean
): P & AiShieldPageProps {
  return {
    ...(props as P),
    aiShield: { isBlocked }
  };
}

/**
 * Pages Router helper.
 *
 * Wrap a `getServerSideProps` to inject `props.aiShield.isBlocked` based on `user-agent`.
 * Redirect / notFound results are passed through unchanged.
 */
export function withShieldGetServerSideProps<P extends Record<string, any> = Record<string, any>>(
  gssp?: GetServerSideProps<P>,
  options?: AIBotDetectionOptions
): GetServerSideProps<P & AiShieldPageProps> {
  return async (
    ctx: GetServerSidePropsContext
  ): Promise<GetServerSidePropsResult<P & AiShieldPageProps>> => {
    const isBlocked = getIsBlockedFromReq(ctx.req, options);

    const result: GetServerSidePropsResult<P> = gssp
      ? await gssp(ctx)
      : ({ props: {} as P } satisfies GetServerSidePropsResult<P>);

    if ('redirect' in result || 'notFound' in result) {
      return result as GetServerSidePropsResult<P & AiShieldPageProps>;
    }

    const resolvedProps = await Promise.resolve(result.props as P);
    return {
      ...result,
      props: mergeAiShieldProps(resolvedProps, isBlocked)
    };
  };
}

