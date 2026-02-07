import { Link } from "react-router-dom";
import { stories, foreword, authorBio } from "../data/stories";

export function HomePage() {
  return (
    <>
      {/* Hero — reproducing the book title page layout */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
        <p className="text-xl md:text-2xl tracking-wide mb-8">
          Óliver Tumi Auðunsson
        </p>
        <h1 className="text-center mb-10">
          <span className="block text-4xl md:text-6xl font-bold italic">
            Óliver Tumi,
          </span>
          <span className="block text-4xl md:text-6xl mt-1">
            segðu mér sögu
          </span>
        </h1>
        <img
          src="/images/title-boy-snail.png"
          alt="Drengur og snigill horfa hvort á annað"
          className="w-64 md:w-80 my-8"
        />
        <p className="text-base md:text-lg mt-6">
          Hallur Karl Hinriksson myndskreytti
        </p>
      </section>

      {/* Foreword */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-6">{foreword.title}</h2>
        <p className="leading-relaxed text-lg">{foreword.text}</p>
        <p className="mt-6 italic">— {foreword.author}</p>
      </section>

      {/* Story index */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-8">Sögurnar</h2>
        <ol className="space-y-4">
          {stories.map((story, i) => (
            <li key={story.slug}>
              <Link
                to={`/sogur/${story.slug}`}
                className="group flex items-baseline gap-3"
              >
                <span className="text-sm tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-lg group-hover:underline underline-offset-4">
                  {story.title}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Author bio */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        <div className="flex flex-col items-center text-center">
          <img
            src={authorBio.photo}
            alt="Óliver Tumi Auðunsson"
            className="w-48 md:w-64 rounded-lg mb-6"
          />
          <p className="leading-relaxed text-lg">{authorBio.text}</p>
          <p className="mt-4 text-sm italic">
            Foreldrar: {authorBio.parents}
          </p>
        </div>
      </section>
    </>
  );
}
