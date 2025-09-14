function Header({ onHomeClick }) {
  return (
    <header>
      <nav>
        <ul>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onHomeClick();
              }}
            >
              HOME
            </a>
          </li>
          <li><a href="#">EXPLORE</a></li>
          <li><a href="#">ABOUT</a></li>
        </ul>
      </nav>
      <h1>THE FINEST COCKTAILS</h1>
      <h2>From Classics to Hidden Gems — Explore Cocktails Your Way.</h2>
    </header>
  );
}

export default Header;