// Mock user data
const users = [
  { id: 1, username: 'user1', email: 'user1@example.com' },
  { id: 2, username: 'user2', email: 'user2@example.com' },
];

// Get all users
export const getUsers = (req: any, res: any) => {
  res.json(users);
};

// Get user by ID
export const getUserById = (req: any, res: any) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(user);
};
