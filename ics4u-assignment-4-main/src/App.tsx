import { MainLayout } from "@ics4u-assignment-04/layouts";
import { ErrorView, Header, HomeView, MoviesView } from "@ics4u-assignment-04/views";
import { Route, Routes } from "react-router-dom";

export const App = () => {
  return (
    <Routes>
      <Route element={<HomeView />} path="/" />
      <Route element={<MainLayout />}></Route>
      <Route element={<Header />} path="/movie">
        <Route element={<MoviesView />} path="/movie/category" />
      </Route>
      <Route element={<ErrorView />} path="*" />
    </Routes>
  );
};
