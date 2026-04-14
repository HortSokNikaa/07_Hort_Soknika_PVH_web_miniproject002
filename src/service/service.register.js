export const registerService = async (request) => {
  const user = {
    firstName: request.firstName,
    lastName: request.lastName,
    email: request.email,
    password: request.password,
    birthDate: request.birthDate,
  };

  const url = `${process.env.AUTH_API_URL}/auths/register`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify(user),
  });

  const registeredUser = await response.json();

  if (!response.ok) {
    throw new Error(registeredUser.message || "Registration failed");
  }

  return registeredUser;
};

export default registerService;