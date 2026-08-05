export function Footer() {
  return (
    <footer className="border-t border-foreground/10">
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-foreground/70">
        <p>&copy; {new Date().getFullYear()} Nicholas Pinto</p>
        <ul className="flex flex-wrap gap-4">
          <li>
            <a className="hover:text-brand" href="mailto:scout.pinto@gmail.com">
              Email
            </a>
          </li>
          <li>
            <a
              className="hover:text-brand"
              href="https://github.com/sudo-nickPinto"
              rel="me noreferrer"
              target="_blank"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              className="hover:text-brand"
              href="https://www.linkedin.com/in/nicholas-pinto-153624277"
              rel="me noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
