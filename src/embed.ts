export const DEFAULT_BASEDASH_URL = "https://charts.basedash.com";

export const EMBED_QUERY_PARAMS = {
  theme: "theme",
  hideOrgName: "hide_org_name",
  hideChat: "hide_chat",
  hideDashboards: "hide_dashboards",
  hideInsights: "hide_insights",
  hideAutomations: "hide_automations",
  hideModels: "hide_models",
  hideSuggestedPrompts: "hide_suggested_prompts",
  hideSidebar: "hide_sidebar",
} as const;

/**
 * Query parameters that choose the page an embed opens on. Unlike
 * `EMBED_QUERY_PARAMS`, they are not remembered for the iframe session.
 */
export const INITIAL_PAGE_QUERY_PARAMS = {
  chat: "chat_id",
  dashboard: "dashboard_id",
  insight: "insight_id",
  automation: "automation_id",
  model: "model_id",
} as const;

export type BasedashTheme = "light" | "dark" | "auto";

/**
 * A Basedash organization membership role.
 *
 * - `ADMIN` can access everything and manage organization settings, members,
 *   data sources, and billing.
 * - `MEMBER` can create and edit, subject to resource access.
 * - `VIEWER` is view-only: it can open resources shared with it, but cannot
 *   create, edit, or chat.
 */
export type BasedashRole = "ADMIN" | "MEMBER" | "VIEWER";

export interface EmbedUser {
  /**
   * The identity Basedash signs the token in as. A token for an email that
   * belongs to a verified Basedash account that is already an active member of
   * the organization, including an admin, signs in as that account; any other
   * email signs in as the embed user Basedash keeps for that address, with its
   * chats and other work.
   *
   * Only sign an email your server has verified belongs to the user, or an
   * address you derive from your own user ID on a domain you control. Never
   * sign an email a user can set or change without verifying it, or they can
   * sign in as someone else, including your Basedash admins.
   */
  email: string;
  firstName?: string;
  lastName?: string;
  /**
   * Applied on every login when supplied. When omitted, an active membership
   * keeps its role and a new or reactivated membership gets `MEMBER`. Use
   * `VIEWER` for users who only need to view what is shared with them.
   *
   * Not applied when `email` belongs to a verified Basedash account that is
   * already an active member of the organization; that account keeps the role
   * set in Basedash.
   */
  role?: BasedashRole;
  /**
   * Names of existing Basedash groups. Applied on every login when supplied:
   * names match existing groups case-insensitively, ignoring leading and
   * trailing spaces; the user is added to every matched group and removed from
   * groups this claim added on an earlier login. `[]` removes every membership
   * the claim added, and omitting the claim leaves memberships unchanged.
   * Groups are never created, and memberships set in Basedash, through the
   * API, or by SCIM are never removed. Like `role`, it is not applied to a
   * reused existing Basedash account.
   *
   * Group membership grants access. It can change which data sources,
   * dashboards, and chats the user can reach, and row-level security policies
   * receive group names, so adding a group can widen the data a user sees.
   * Only pass names your server controls, never names a user can choose or
   * rename.
   */
  groups?: string[];
}

/**
 * Embed options choose what the embedded app shows. They are presentation
 * only, not access control: a user can still open any page and run any action
 * their Basedash role, groups, and resource access allow. Restrict access with
 * `role` and `groups` in the signed token.
 */
export interface EmbedOptions {
  theme?: BasedashTheme;
  hideOrgName?: boolean;
  hideChat?: boolean;
  hideDashboards?: boolean;
  hideInsights?: boolean;
  hideAutomations?: boolean;
  hideModels?: boolean;
  hideSuggestedPrompts?: boolean;
  /**
   * Do not render the left sidebar at all, with no way to reopen it. Your app
   * then owns navigation, so pair this with a single visible feature and, for
   * dashboards, an initial page. Like the other options, this removes
   * navigation UI but does not stop a user from opening other pages.
   */
  hideSidebar?: boolean;
}

export type EmbedInitialPageType = keyof typeof INITIAL_PAGE_QUERY_PARAMS;

/**
 * The page an embed opens on. This only chooses where the embed starts: users
 * can still navigate elsewhere. Basedash ignores it and opens the default page
 * when the page's feature is hidden or disabled.
 */
export interface EmbedInitialPage {
  type: EmbedInitialPageType;
  id: string;
}

export interface BuildEmbedUrlOptions {
  token: string;
  options?: EmbedOptions;
  initialPage?: EmbedInitialPage;
  /**
   * Override this when embedding a self-hosted Basedash instance.
   *
   * @default "https://charts.basedash.com"
   */
  instanceUrl?: string;
}

export interface BuildSharedDashboardUrlOptions {
  publicSharingLinkId: string;
  /**
   * A token created with `createDashboardFilterToken` from
   * `@basedash/embed/server`.
   */
  filterToken?: string;
  /**
   * Override this when embedding a self-hosted Basedash instance.
   *
   * @default "https://charts.basedash.com"
   */
  instanceUrl?: string;
}

export const DEFAULT_EMBED_OPTIONS = {
  theme: "auto",
  hideOrgName: false,
  hideChat: false,
  hideDashboards: false,
  hideInsights: false,
  hideAutomations: false,
  hideModels: false,
  hideSuggestedPrompts: false,
  hideSidebar: false,
} as const satisfies Required<EmbedOptions>;

export const CHAT_EMBED_OPTIONS = {
  ...DEFAULT_EMBED_OPTIONS,
  hideOrgName: true,
  hideDashboards: true,
  hideInsights: true,
  hideAutomations: true,
  hideModels: true,
} as const satisfies Required<EmbedOptions>;

export const DASHBOARDS_EMBED_OPTIONS = {
  ...DEFAULT_EMBED_OPTIONS,
  hideOrgName: true,
  hideChat: true,
  hideInsights: true,
  hideAutomations: true,
  hideModels: true,
} as const satisfies Required<EmbedOptions>;

export const INSIGHTS_EMBED_OPTIONS = {
  ...DEFAULT_EMBED_OPTIONS,
  hideOrgName: true,
  hideChat: true,
  hideDashboards: true,
  hideAutomations: true,
  hideModels: true,
} as const satisfies Required<EmbedOptions>;

export const AUTOMATIONS_EMBED_OPTIONS = {
  ...DEFAULT_EMBED_OPTIONS,
  hideOrgName: true,
  hideChat: true,
  hideDashboards: true,
  hideInsights: true,
  hideModels: true,
} as const satisfies Required<EmbedOptions>;

export const MODELS_EMBED_OPTIONS = {
  ...DEFAULT_EMBED_OPTIONS,
  hideOrgName: true,
  hideChat: true,
  hideDashboards: true,
  hideInsights: true,
  hideAutomations: true,
} as const satisfies Required<EmbedOptions>;

export function buildEmbedUrl({
  token,
  options,
  initialPage,
  instanceUrl = DEFAULT_BASEDASH_URL,
}: BuildEmbedUrlOptions): string {
  assertNonEmpty(token, "token");
  if (initialPage !== undefined) {
    assertNonEmpty(initialPage.id, "initialPage.id");
  }

  const url = createInstanceUrl(instanceUrl, "api/sso/jwt");
  const resolvedOptions: Required<EmbedOptions> = {
    theme: options?.theme ?? DEFAULT_EMBED_OPTIONS.theme,
    hideOrgName:
      options?.hideOrgName ?? DEFAULT_EMBED_OPTIONS.hideOrgName,
    hideChat: options?.hideChat ?? DEFAULT_EMBED_OPTIONS.hideChat,
    hideDashboards:
      options?.hideDashboards ?? DEFAULT_EMBED_OPTIONS.hideDashboards,
    hideInsights:
      options?.hideInsights ?? DEFAULT_EMBED_OPTIONS.hideInsights,
    hideAutomations:
      options?.hideAutomations ?? DEFAULT_EMBED_OPTIONS.hideAutomations,
    hideModels: options?.hideModels ?? DEFAULT_EMBED_OPTIONS.hideModels,
    hideSuggestedPrompts:
      options?.hideSuggestedPrompts ??
      DEFAULT_EMBED_OPTIONS.hideSuggestedPrompts,
    hideSidebar: options?.hideSidebar ?? DEFAULT_EMBED_OPTIONS.hideSidebar,
  };

  url.searchParams.set("jwt", token);
  url.searchParams.set(EMBED_QUERY_PARAMS.theme, resolvedOptions.theme);
  url.searchParams.set(
    EMBED_QUERY_PARAMS.hideOrgName,
    String(resolvedOptions.hideOrgName),
  );
  url.searchParams.set(
    EMBED_QUERY_PARAMS.hideChat,
    String(resolvedOptions.hideChat),
  );
  url.searchParams.set(
    EMBED_QUERY_PARAMS.hideDashboards,
    String(resolvedOptions.hideDashboards),
  );
  url.searchParams.set(
    EMBED_QUERY_PARAMS.hideInsights,
    String(resolvedOptions.hideInsights),
  );
  url.searchParams.set(
    EMBED_QUERY_PARAMS.hideAutomations,
    String(resolvedOptions.hideAutomations),
  );
  url.searchParams.set(
    EMBED_QUERY_PARAMS.hideModels,
    String(resolvedOptions.hideModels),
  );
  url.searchParams.set(
    EMBED_QUERY_PARAMS.hideSuggestedPrompts,
    String(resolvedOptions.hideSuggestedPrompts),
  );
  url.searchParams.set(
    EMBED_QUERY_PARAMS.hideSidebar,
    String(resolvedOptions.hideSidebar),
  );
  if (initialPage !== undefined) {
    url.searchParams.set(
      INITIAL_PAGE_QUERY_PARAMS[initialPage.type],
      initialPage.id,
    );
  }

  return url.toString();
}

export function buildSharedDashboardUrl({
  publicSharingLinkId,
  filterToken,
  instanceUrl = DEFAULT_BASEDASH_URL,
}: BuildSharedDashboardUrlOptions): string {
  assertNonEmpty(publicSharingLinkId, "publicSharingLinkId");

  const path = filterToken
    ? `shared/${encodeURIComponent(publicSharingLinkId)}/${encodeURIComponent(
        filterToken,
      )}`
    : `shared/${encodeURIComponent(publicSharingLinkId)}`;

  return createInstanceUrl(instanceUrl, path).toString();
}

function createInstanceUrl(instanceUrl: string, path: string): URL {
  let baseUrl: URL;

  try {
    baseUrl = new URL(instanceUrl);
  } catch {
    throw new TypeError(`instanceUrl must be a valid URL: ${instanceUrl}`);
  }

  if (baseUrl.protocol !== "https:" && baseUrl.protocol !== "http:") {
    throw new TypeError("instanceUrl must use http or https");
  }

  baseUrl.search = "";
  baseUrl.hash = "";
  if (!baseUrl.pathname.endsWith("/")) {
    baseUrl.pathname += "/";
  }

  return new URL(path, baseUrl);
}

function assertNonEmpty(value: string, name: string): void {
  if (value.trim().length === 0) {
    throw new TypeError(`${name} must not be empty`);
  }
}
