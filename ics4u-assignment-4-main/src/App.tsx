import { MainLayout } from "@ics4u-assignment-04/layouts";
import { ErrorView, HomeView } from "@ics4u-assignment-04/views";
import { Route, Routes } from "react-router-dom";
import { useTmdb } from "./hooks";
import { MOVIE_ENDPOINT } from "./constants";
import { Footer } from "./components/elements/Footer";

export const App = () => {
  return (
    <Routes>
      <Route element={<HomeView />} path="/" />
      <Route element={<MainLayout />}></Route>
      <Route element={<ErrorView />} path="*" />
    </Routes>
  );
};
