import { render } from "@testing-library/react";
import App from "../src/App";
import { BrowserRouter } from "react-router-dom";

test("renders App", () => {
  const { getByText } = render(<BrowserRouter><App /></BrowserRouter>);
  expect(getByText(/TaskMgmt/i)).toBeInTheDocument();
});
