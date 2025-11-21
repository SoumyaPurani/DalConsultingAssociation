'use strict';

const { Resend } = require('resend');
const resend = new Resend(process.env.RESEND_API_KEY);

module.exports = { 
  async afterCreate(event) {
    const { result } = event;

    try {
      const { data, error } = await resend.emails.send({
        to: 'dca@dal.ca',
        from: 'dalhousieconsultingassociation@gmail.com',
        subject: 'New Contact Form Submission',
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${result.name}</p>
          <p><strong>Email:</strong> ${result.email}</p>
          <p><strong>Message:</strong></p>
          <p>${result.message}</p>
        `
      });

      if (error) throw error;
      console.log('Email sent:', data.id);
    } catch (err) {
      console.error('Email failed:', err);
    }
  }
};