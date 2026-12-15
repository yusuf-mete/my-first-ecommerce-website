import { Route, Switch, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import HomePage from '../pages/HomePage.jsx';
import TaskPendingPage from '../pages/TaskPendingPage.jsx';
import { routeTasks } from '../data/home.js';

export default function PageContent() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return <main id="main-content" tabIndex={-1}>
    <Switch>
      <Route exact path="/" component={HomePage} />
      {routeTasks.map(route => <Route key={route.path} path={route.path} render={() => <TaskPendingPage title={route.title} task={route.task} />} />)}
      <Route path="/blog" render={() => <TaskPendingPage title="Blog" task="T02 / theme navigation" />} />
      <Route path="/pricing" render={() => <TaskPendingPage title="Pricing" task="Theme navigation" />} />
      <Route path="/favorites" render={() => <TaskPendingPage title="Favourites" task="Theme navigation" />} />
      <Route render={() => <TaskPendingPage title="Page not found" />} />
    </Switch>
  </main>;
}
