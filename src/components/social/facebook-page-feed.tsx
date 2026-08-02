import {
  Angry,
  Frown,
  Heart,
  Laugh,
  MessageCircle,
  Share2,
  Sparkles,
  ThumbsUp,
} from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { getFacebookPagePosts } from "@/lib/facebook";

const POST_MESSAGE_MAX_LENGTH = 140;

const postDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const countFormatter = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

function truncateMessage(message: string, maxLength: number) {
  if (message.length <= maxLength) {
    return message;
  }

  return `${message.slice(0, maxLength).trimEnd()}…`;
}

function formatCount(count: number) {
  return countFormatter.format(count);
}

function ReactionIcon({ label }: { label: string }) {
  const iconProps = {
    "aria-hidden": true,
    className: "h-3.5 w-3.5 text-brass",
    strokeWidth: 1.75,
  } as const;

  switch (label) {
    case "Like":
      return <ThumbsUp {...iconProps} />;
    case "Love":
      return <Heart {...iconProps} />;
    case "Haha":
      return <Laugh {...iconProps} />;
    case "Wow":
      return <Sparkles {...iconProps} />;
    case "Sad":
      return <Frown {...iconProps} />;
    case "Angry":
      return <Angry {...iconProps} />;
    default:
      return <Heart {...iconProps} />;
  }
}

export async function FacebookPageFeed() {
  const facebookUrl = site.footer.facebookUrl;
  const posts = await getFacebookPagePosts();

  if (posts.length === 0) {
    return (
      <p className="text-[15.5px] text-ink-soft">
        We couldn&apos;t load the latest updates right now - check back soon, or{" "}
        <a
          href={facebookUrl}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-forest hover:text-forest-mid"
        >
          visit the Facebook page
        </a>
        .
      </p>
    );
  }

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-3">
        {posts.map((post) => (
          <article key={post.id} className="flex flex-col border border-line bg-paper">
            {post.imageUrl ? (
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={post.imageUrl}
                  alt=""
                  fill
                  loading="lazy"
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                  unoptimized
                />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col gap-3 p-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-brass">
                {postDateFormatter.format(new Date(post.createdTime))}
              </p>
              {post.message ? (
                <p className="text-[14.5px] text-ink-soft">
                  {truncateMessage(post.message, POST_MESSAGE_MAX_LENGTH)}
                </p>
              ) : null}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3 text-xs text-ink-soft">
                {post.reactionBreakdown.length > 0 ? (
                  post.reactionBreakdown.map((reaction) => (
                    <span
                      key={reaction.label}
                      className="inline-flex items-center gap-1.5"
                      title={`${formatCount(reaction.count)} ${reaction.label} reactions`}
                    >
                      <ReactionIcon label={reaction.label} />
                      {formatCount(reaction.count)}
                      <span className="sr-only">{reaction.label} reactions</span>
                    </span>
                  ))
                ) : post.reactionCount !== undefined ? (
                  <span
                    className="inline-flex items-center gap-1.5"
                    title={`${formatCount(post.reactionCount)} reactions`}
                  >
                    <Heart
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-brass"
                      strokeWidth={1.75}
                    />
                    {formatCount(post.reactionCount)}
                    <span className="sr-only">reactions</span>
                  </span>
                ) : null}
                {post.commentCount !== undefined ? (
                  <span
                    className="inline-flex items-center gap-1.5"
                    title={`${formatCount(post.commentCount)} comments`}
                  >
                    <MessageCircle
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-brass"
                      strokeWidth={1.75}
                    />
                    {formatCount(post.commentCount)}
                    <span className="sr-only">comments</span>
                  </span>
                ) : null}
                <span
                  className="inline-flex items-center gap-1.5"
                  title={`${formatCount(post.shareCount)} shares`}
                >
                  <Share2
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-brass"
                    strokeWidth={1.75}
                  />
                  {formatCount(post.shareCount)}
                  <span className="sr-only">shares</span>
                </span>
              </div>
              <a
                href={post.permalinkUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-forest hover:text-forest-mid"
              >
                View post <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10">
        <Button asChild variant="outline">
          <a href={facebookUrl} target="_blank" rel="noreferrer">
            View all updates on Facebook <span aria-hidden="true">→</span>
          </a>
        </Button>
      </div>
    </div>
  );
}
