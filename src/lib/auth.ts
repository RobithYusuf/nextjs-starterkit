export type User = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  location: string;
  avatar: string;
};

const demoUser: User = {
  firstName: "Musharof",
  lastName: "Chowdhury",
  email: "randomuser@pimjo.com",
  phone: "+09 363 398 46",
  role: "Team Manager",
  location: "Arizona, United States",
  avatar: "/images/user/owner.jpg",
};

/**
 * TODO(auth): return the signed-in user from your session.
 *
 * This template has NO authentication: every page is public and this function
 * always returns the demo user. Connect your auth provider here, then redirect
 * visitors without a session in `src/app/(admin)/layout.tsx`. Also check the
 * session again wherever you read or change private data (server actions, route
 * handlers, data access) because a layout does not protect those.
 */
export async function getCurrentUser(): Promise<User> {
  return demoUser;
}
