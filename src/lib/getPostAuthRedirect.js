export function getPostAuthRedirect(user) {
  if (!user.username) {
    return "/onboarding";
  }

  return `/${user.username}`;
}
