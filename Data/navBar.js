import { contact, social, todoList, doc, image } from "./details.js";;

export function detailsNavBar(){
  const html = `
    <div class="nav_head">
      <img src="Image/save_details Logo.png" alt="" width="80px">
      <h1>Save Details</h1>
    </div>
    <div class="nav_body">
      <a href="index.html">Home</a>
      <a href="contactUs.html">Contact us</a>
      <a href="dev.html">Developers</a>
    </div>
    <div class="nav_detail">
      <h2>Your Details</h2>
      <a href="contact.html">
        <img src="Image/contact.png" alt="" width="20px">
        <p>Contact <span class=js-contact-counter>(${contact.length})<span></p>
      </a>
      <a href="web_social.html">
        <img src="Image/world-wide-web.png" alt="" width="20px">
        <p>Web & Social Media <span class=js-social-counter><span>(${social.length})</p>
      </a>
      <a href="todoList.html">
        <img src="Image/transaction-history.png" alt="" width="20px">
        <p>To Do List <span class=js-todo-counter>(${todoList.length})<span></p>
      </a>
      <a href="document.html">
        <img src="Image/documents.png" alt="" width="20px">
        <p>Document <span class=js-todo-counter>(${doc.length})<span></p>
      </a>
      <a href="image.html">
        <img src="Image/image.png" alt="" width="20px">
        <p>Image <span class=js-todo-counter>(${image.length})<span></p>
      </a>
    </div>
    <div class="nav_footer">
      <h2>Follow us</h2>
      <div>
        <a href="https://www.tiktok.com/@astor.atr09" target="_blank">
          <img src="Image/tik-tok.png" alt="" width="20px">
        </a>
        <a href="https://wa.me/qr/OKE6FYTOFTC7P1" target="_blank">
          <img src="Image/whatsapp.png" alt="" width="20px">
        </a>
        <a href="https://web.facebook.com/atr.astor" target="_blank">
          <img src="Image/facebook.png" alt="" width="20px">
        </a>
        <a href="mailto:yusufastor09@gmail.com">
          <img src="Image/communication.png" alt="" width="20px">
        </a>
        <a href="">
          <img src="Image/twitter.png" alt="" width="20px">
        </a>
        <a href="">
          <img src="Image/instagram.png" alt="" width="20px">
        </a>
      </div>
    </div>
    <footer style="text-align: center;">&copy 2026 Astor Multi-Tech, Alright reserved.</footer>
  `;

  return html;
};

document.querySelector('.js-navbar')
  .innerHTML = detailsNavBar();
