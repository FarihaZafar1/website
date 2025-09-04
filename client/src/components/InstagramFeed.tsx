import { instagramPosts } from "../data/treatments";

const InstagramFeed = () => {
  return (
    <section className="mb-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="heading-instagram">
          @thenovaclinic.ae
        </h2>
        <p className="text-lg text-muted-foreground mb-6">
          Follow us on Instagram to stay up to date and see the latest treatments.
        </p>
        <a
          href="https://www.instagram.com/thenovaclinic.ae/"
          className="inline-flex items-center bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-medium hover:from-pink-600 hover:to-purple-700 transition-all"
          data-testid="link-instagram-follow"
        >
          <i className="fab fa-instagram mr-2"></i>
          Follow on Instagram
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {instagramPosts.map((post) => (
          <div
            key={post.id}
            className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow"
            data-testid={`card-instagram-post-${post.id}`}
          >
            <img
              src={post.image}
              alt={`Instagram post ${post.id}`}
              className="w-full h-48 object-cover"
              data-testid={`img-instagram-post-${post.id}`}
            />
            <div className="p-4">
              <p className="text-sm text-muted-foreground line-clamp-3" data-testid={`text-instagram-caption-${post.id}`}>
                {post.caption}
              </p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-muted-foreground" data-testid={`text-instagram-date-${post.id}`}>
                  {post.date}
                </span>
                <div className="flex space-x-2">
                  <button className="text-muted-foreground hover:text-red-500 cursor-pointer transition-colors" data-testid={`button-like-${post.id}`}>
                    <i className="far fa-heart"></i>
                  </button>
                  <button className="text-muted-foreground cursor-pointer" data-testid={`button-comment-${post.id}`}>
                    <i className="far fa-comment"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InstagramFeed;
