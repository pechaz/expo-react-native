import type { User } from '@/features/users/types/user';

function scoreMatch(candidate: User, currentUser: User): number {
  let score = 0;

  if (candidate.address.city === currentUser.address.city) {
    score += 3;
  }

  if (candidate.address.country === currentUser.address.country) {
    score += 1;
  }

  const ageDiff = Math.abs(candidate.age - currentUser.age);
  if (ageDiff <= 3) {
    score += 3;
  } else if (ageDiff <= 7) {
    score += 1;
  }

  if (candidate.gender === currentUser.gender) {
    score += 1;
  }

  return score;
}

export function getTopMatches(currentUser: User, allUsers: User[], count = 3): User[] {
  return allUsers
    .filter((user) => user.id !== currentUser.id)
    .map((user) => ({ user, score: scoreMatch(user, currentUser) }))
    .sort((a, b) => b.score - a.score || a.user.id - b.user.id)
    .slice(0, count)
    .map(({ user }) => user);
}
