import blogApi from "../redux/blogApi";

export const fetchBlogs = async () => {
  const response = await blogApi.get("/posts");

  return response.data.posts;
};