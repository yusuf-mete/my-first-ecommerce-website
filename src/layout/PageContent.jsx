import { Link, Route, Switch, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import HomePage from '../pages/HomePage.jsx';
import ShopPage from '../pages/ShopPage.jsx';
import ProductDetailPage from '../pages/ProductDetailPage.jsx';

export default function PageContent() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <main id="main-content" tabIndex={-1}>
      <Switch>
        <Route exact path="/" component={HomePage} />
        <Route exact path="/shop" component={ShopPage} />
        <Route
          exact
          path="/shop/:gender/:categoryName/:categoryId/:productNameSlug/:productId"
          component={ProductDetailPage}
        />
        <Route>
          <section className="mx-auto flex min-h-96 max-w-content flex-col items-start justify-center gap-5 px-6 py-20">
            <h1 className="text-4xl font-bold">Coming soon</h1>
            <p className="text-muted">This page is not available yet.</p>
            <Link
              to="/"
              className="rounded bg-primary px-5 py-3 text-sm font-bold text-white"
            >
              Back to home
            </Link>
          </section>
        </Route>
      </Switch>
    </main>
  );
}
