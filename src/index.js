'use strict';

module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   */
  register({ strapi }) {
    // Notify by email when a visitor submits the contact form.
    // Document Service middleware (Strapi v5) replaces the former afterCreate lifecycle:
    // it runs once per document, even with Draft & Publish enabled.
    strapi.documents.use(async (context, next) => {
      const result = await next();

      if (context.uid === 'api::form.form' && context.action === 'create' && result) {
        try {
          await strapi
            .plugin('email')
            .service('email')
            .send({
              to: 'postmaster@trico-ontheroad.com',
              from: 'postmaster@trico-ontheroad.com',
              subject: "Nouveau message d'un internaute",
              text: `${result.name} (${result.email}) a laissé un message: ${result.message}`,
            });
        } catch (err) {
          strapi.log.error('Contact form email failed', err);
        }
      }

      return result;
    });
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   */
  bootstrap(/*{ strapi }*/) {},
};
