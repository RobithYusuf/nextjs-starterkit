import type { Metadata } from "next";
import Link from "next/link";
import ErrorScreen, {
  errorActionClasses,
} from "@/components/common/ErrorScreen";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      message="We can’t seem to find the page you are looking for!"
    >
      <Link href="/" className={errorActionClasses}>
        Back to Home Page
      </Link>
    </ErrorScreen>
  );
}
