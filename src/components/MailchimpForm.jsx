import MailchimpSubscribe from "react-mailchimp-subscribe";

const postUrl = "https://abc123.us21.list-manage.com/subscribe/post?u=xxxxx&id=yyyyy"; // Replace with yours

export const MailchimpForm = () => {
  return (
    <div className="newsletter-bx">
      <h3>Subscribe to our Newsletter</h3>
      <MailchimpSubscribe
        url={postUrl}
        render={({ subscribe, status, message }) => (
          <div className="new-email-bx">
            <input
              type="email"
              placeholder="Email Address"
              onChange={(e) => (window.email = e.target.value)}
            />
            <button onClick={() => subscribe({ EMAIL: window.email })}>
              Submit
            </button>
          </div>
        )}
      />
    </div>
  );
};
