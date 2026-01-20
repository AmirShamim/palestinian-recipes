export default function Introduction() {
  return (
    <section id="about" className="glass-card p-6 md:p-8 mb-8 animate-slide-up">
      <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-4 flex items-center gap-2">
        <span>🍽️</span> Introduction
      </h2>
      <div className="space-y-4 text-white/80 leading-relaxed">
        <p className="text-lg">
          Welcome to a collection of <span className="text-orange-500 font-semibold">15 famous Palestinian recipes</span>, crafted with love by Malak Miqdad.
        </p>
        <blockquote className="border-l-4 border-orange-500/50 pl-4 italic text-white/70">
          &ldquo;My name is Malak Miqdad, a third-year university student studying multimedia via e-learning. Because of the war, I had some practical subjects in the first year that required designing advertisements and magazines.&rdquo;
        </blockquote>
        <p>
          All recipes written in this book are <span className="text-orange-400">authentic</span> and represent the rich culinary heritage of Palestine.
        </p>
      </div>
    </section>
  );
}
