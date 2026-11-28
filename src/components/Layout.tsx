import { useEffect, type ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface LayoutProps {
  title: string;
  description: string;
  topElement?: ReactNode;
  mainClassName?: string;
  children: ReactNode;
}

export function Layout({
  title,
  description,
  topElement,
  mainClassName,
  children,
}: LayoutProps) {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      {topElement}
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className={mainClassName ? `page-main ${mainClassName}` : 'page-main'}
      >
        {children}
      </main>
      <Footer />
    </>
  );
}
