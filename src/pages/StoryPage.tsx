import { useParams, Link, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { stories } from "../data/stories";

export function StoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const storyIndex = stories.findIndex((s) => s.slug === slug);
  const story = stories[storyIndex];

  useEffect(() => {
    if (story) {
      document.title = story.seoTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", story.seoDescription);

      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute("content", story.seoTitle);

      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute("content", story.seoDescription);

      if (story.illustration) {
        const ogImage = document.querySelector('meta[property="og:image"]');
        if (ogImage) ogImage.setAttribute("content", story.illustration);
      }
    }
    return () => {
      document.title = "Óliver Tumi, segðu mér sögu";
    };
  }, [story]);

  if (!story) return <Navigate to="/" replace />;

  const prevStory = storyIndex > 0 ? stories[storyIndex - 1] : null;
  const nextStory =
    storyIndex < stories.length - 1 ? stories[storyIndex + 1] : null;

  return (
    <article className="max-w-2xl mx-auto px-6 py-16">
      <Link
        to="/"
        className="text-sm mb-8 inline-block"
      >
        &larr; Allar sögur
      </Link>

      <h1 className="text-3xl md:text-4xl font-semibold mb-8">
        {story.title}
      </h1>

      {story.illustration && (
        <figure className="my-10">
          <img
            src={story.illustration}
            alt={story.illustrationCaption || story.title}
            className="w-full max-w-lg mx-auto"
          />
          {story.illustrationCaption && (
            <figcaption className="text-center italic mt-3 text-sm">
              {story.illustrationCaption}
            </figcaption>
          )}
        </figure>
      )}

      <div className="text-lg leading-relaxed whitespace-pre-line">
        {story.text}
      </div>

      {/* Navigation between stories */}
      <nav className="flex justify-between items-center mt-16 pt-8 border-t border-black/10">
        {prevStory ? (
          <Link
            to={`/sogur/${prevStory.slug}`}
            className="hover:underline underline-offset-4"
          >
            &larr; {prevStory.title}
          </Link>
        ) : (
          <span />
        )}
        {nextStory ? (
          <Link
            to={`/sogur/${nextStory.slug}`}
            className="hover:underline underline-offset-4 text-right"
          >
            {nextStory.title} &rarr;
          </Link>
        ) : (
          <Link
            to="/"
            className="hover:underline underline-offset-4"
          >
            Til baka &rarr;
          </Link>
        )}
      </nav>
    </article>
  );
}
