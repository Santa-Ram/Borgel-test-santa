import {
  AtSign,
  Contact,
  Facebook,
  Instagram,
  Phone,
  Send,
} from "lucide-react";

const ContactButtontest = () => {
  return (
    <div>
      <div className="fab fab-flower">
        {/* a focusable div with tabIndex is necessary to work on all browsers. role="button" is necessary for accessibility */}
        <div
          tabIndex={0}
          role="button"


          className="btn btn-lg btn-circle btn-success"
        >
          <Contact />
        </div>

        {/* Main Action button replaces the original button when FAB is open */}
        <button className="fab-main-action btn btn-circle btn-lg">
          <Send />
        </button>

        {/* buttons that show up when FAB is open */}
        <button className="btn btn-lg btn-circle">
          <a href="#">
            <Facebook />
          </a>
        </button>
        <button className="btn btn-lg btn-circle">
          <a href="#">
            <Instagram />
          </a>
        </button>
        <button className="btn btn-lg btn-circle">
          {" "}
          <a href="#">
            <AtSign />
          </a>
        </button>
        <button className="btn btn-lg btn-circle">
          <a href="#">
            <Phone />
          </a>
        </button>
      </div>
    </div>
  );
};

export default ContactButtontest;
