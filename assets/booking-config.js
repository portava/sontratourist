/* Booking settings. Everything here is public (it is sent to every visitor's browser), so never put a password or secret key here.

   Emails to the guest and to you are sent through EmailJS (free plan: 200 emails a month).
   1. Create a free account at https://www.emailjs.com
   2. Email Services > Add service > Gmail, sign in with the inbox that should send the emails. Copy the Service ID.
   3. Email Templates > Create template:
        To Email:  {{to_email}}
        Reply To:  {{reply_to}}
        Subject:   {{subject}}
        Content:   {{message}}
      Save and copy the Template ID.
   4. Account > General: copy the Public Key.
   5. Paste the three values below and publish the site.
   Until all three are filled in, the booking page still works: guests send the booking to you on WhatsApp or by email themselves. */
window.BOOKING_CONFIG = {
  hostEmail: "sontratourist.dn@gmail.com",   // where new bookings are emailed
  hostWhatsApp: "84931056777",              // WhatsApp number, digits only, with country code
  emailjs: {
    publicKey: "",
    serviceId: "",
    templateId: ""
  }
};
