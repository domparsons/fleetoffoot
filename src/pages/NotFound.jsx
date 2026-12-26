import { Link } from "react-router-dom";
import Container from "../components/Container.jsx";
import PageHero from "../components/PageHero.jsx";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" />
      <Container className="pb-16 md:pb-24">
        <div className="flex flex-wrap gap-3">
          <Link to="/" className="btn btn-primary">
            Home
          </Link>
          <Link to="/information" className="btn btn-primary">
            Information
          </Link>
        </div>
      </Container>
    </>
  );
}
