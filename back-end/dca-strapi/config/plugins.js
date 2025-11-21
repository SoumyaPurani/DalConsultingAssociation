// module.exports = () => ({});

module.exports = ({ env }) => ({
  upload: {
    config: {
      provider: 'strapi-provider-upload-supabase',
      providerOptions: {
        apiUrl: process.env.SUPABASE_URL,
        apiKey: process.env.SUPABASE_KEY,
        bucket: process.env.SUPABASE_BUCKET, // The bucket name (supabase)
        directory: 'files', // Specify the subdirectory
        options: {}, // Leave options empty unless you need specific settings
      },
    },
  },
  email: {
    config: {
      provider: 'strapi-provider-email-resend',
      providerOptions: {
        apiKey: env('RESEND_API_KEY'), // Required
      },
      settings: {
        defaultFrom: 'dalhousieconsultingassociation@gmail.com',
        defaultReplyTo: 'dalhousieconsultingassociation@gmail.com',
      },
    }
  },
  meilisearch: {
    config: {
      host: env('MEILISEARCH_HOST', 'http://meilisearch:7700'),
      apiKey: env('MEILISEARCH_API_KEY', 'KeJFywTSnfcuzrt8RkqjiP5-TIkKXJs-e1Mp1vxtifU'),
      settings: {
        // Add your content types here that you want to index
        // For example:
        // 'api::article.article': {
        //   searchableAttributes: ['title', 'content'],
        //   filterableAttributes: ['category', 'publishedAt'],
        // },
      },
    }
  }
});
