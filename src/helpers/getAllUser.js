export const getUsers = async (params) => {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/${params}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
};
