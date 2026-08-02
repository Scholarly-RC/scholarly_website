const GRAPH_API_VERSION = "v26.0";
const POST_LIMIT = 3;
const REVALIDATE_SECONDS = 3600;

type FacebookSummary = {
  summary?: {
    total_count?: number;
  };
};

export type FacebookReactionCount = {
  label: string;
  count: number;
};

export type FacebookPost = {
  id: string;
  message?: string;
  createdTime: string;
  imageUrl?: string;
  permalinkUrl: string;
  reactionCount?: number;
  reactionBreakdown: FacebookReactionCount[];
  shareCount: number;
  commentCount?: number;
};

type FacebookFeedResponse = {
  data?: Array<{
    id: string;
    message?: string;
    full_picture?: string;
    permalink_url: string;
    created_time: string;
    shares?: {
      count?: number;
    };
    reactions?: FacebookSummary;
    reaction_like?: FacebookSummary;
    reaction_love?: FacebookSummary;
    reaction_haha?: FacebookSummary;
    reaction_wow?: FacebookSummary;
    reaction_sad?: FacebookSummary;
    reaction_angry?: FacebookSummary;
    comments?: FacebookSummary;
  }>;
};

const FACEBOOK_POST_FIELDS = [
  "message",
  "full_picture",
  "permalink_url",
  "created_time",
  "shares",
  "reactions.limit(0).summary(true)",
  "reactions.type(LIKE).limit(0).summary(true).as(reaction_like)",
  "reactions.type(LOVE).limit(0).summary(true).as(reaction_love)",
  "reactions.type(HAHA).limit(0).summary(true).as(reaction_haha)",
  "reactions.type(WOW).limit(0).summary(true).as(reaction_wow)",
  "reactions.type(SAD).limit(0).summary(true).as(reaction_sad)",
  "reactions.type(ANGRY).limit(0).summary(true).as(reaction_angry)",
  "comments.limit(0).summary(true)",
].join(",");

const REACTION_TYPES = [
  ["Like", "reaction_like"],
  ["Love", "reaction_love"],
  ["Haha", "reaction_haha"],
  ["Wow", "reaction_wow"],
  ["Sad", "reaction_sad"],
  ["Angry", "reaction_angry"],
] as const;

function readSummaryCount(summary?: FacebookSummary) {
  const count = summary?.summary?.total_count;
  return typeof count === "number" ? count : undefined;
}

export async function getFacebookPagePosts(): Promise<FacebookPost[]> {
  const pageId = process.env.FACEBOOK_PAGE_ID;
  const accessToken = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;

  if (!pageId || !accessToken) {
    return [];
  }

  const url = new URL(`https://graph.facebook.com/${GRAPH_API_VERSION}/${pageId}/feed`);

  url.searchParams.set("fields", FACEBOOK_POST_FIELDS);
  url.searchParams.set("limit", String(POST_LIMIT));
  url.searchParams.set("access_token", accessToken);

  try {
    const response = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as FacebookFeedResponse;

    return (payload.data ?? []).map((post) => {
      const reactionBreakdown = REACTION_TYPES.flatMap(([label, field]) => {
        const count = readSummaryCount(post[field]);

        return count && count > 0 ? [{ label, count }] : [];
      });

      return {
        id: post.id,
        message: post.message,
        createdTime: post.created_time,
        imageUrl: post.full_picture,
        permalinkUrl: post.permalink_url,
        reactionCount: readSummaryCount(post.reactions),
        reactionBreakdown,
        shareCount: post.shares?.count ?? 0,
        commentCount: readSummaryCount(post.comments),
      };
    });
  } catch {
    return [];
  }
}
