export const QuerySql = {

  /**
   * Get user by email
   * @param $1 → email
   */
  GET_USER_BY_EMAIL: `
    SELECT
      id,
      email,
      role,
      status,
      created_at
    FROM users
    WHERE email = $1
  `,

  /**
   * Get users by role
   * @param $1 → role
   */
  GET_USERS_BY_ROLE: `
    SELECT
      id,
      email,
      role,
      status
    FROM users
    WHERE role = $1
  `,

  /**
   * Get active users
   */
  GET_ACTIVE_USERS: `
    SELECT
      id,
      email,
      role
    FROM users
    WHERE status = 'ACTIVE'
  `
};
