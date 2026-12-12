/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";

axios.defaults.withCredentials = true;

const HTTP_SERVER =
  process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000";
// Server should be https://kabizine.onrender.com/
const USERS_API = `${HTTP_SERVER}/api/users`;
const ISSUES_API = `${HTTP_SERVER}/api/issues`;
const FUNDRAISERS_API = `${HTTP_SERVER}/api/fundraisers`;
const PRODUCTS_API = `${HTTP_SERVER}/api/products`;

// accounts
export const signin = async (credentials: any) =>
  (await axios.post(`${USERS_API}/signin`, credentials)).data;
export const signup = async (user: any) =>
  (await axios.post(`${USERS_API}/signup`, user)).data;
export const signout = async () =>
  (await axios.post(`${USERS_API}/signout`)).data;
export const fetchProfile = async () =>
  (await axios.get(`${USERS_API}/profile`)).data;
export const findUserById = async (userId: string) =>
  (await axios.get(`${USERS_API}/${userId}`)).data;
export const updateUser = async (user: any) =>
  (await axios.put(`${USERS_API}/${user._id}`, user)).data;

// home & newsletter
export const fetchHome = async () =>
  (await axios.get(`${HTTP_SERVER}/api/home`)).data;
export const subscribe = async (email: string) =>
  (await axios.post(`${HTTP_SERVER}/api/newsletter`, { email })).data;

// library
export const findIssues = async (params: any = {}) =>
  (await axios.get(ISSUES_API, { params })).data;
export const findIssueById = async (issueId: string) =>
  (await axios.get(`${ISSUES_API}/${issueId}`)).data;
export const findCharacters = async () =>
  (await axios.get(`${HTTP_SERVER}/api/characters`)).data;

// fundraisers
export const searchFundraisers = async (criteria: string) =>
  (await axios.get(`${FUNDRAISERS_API}/search`, { params: { criteria } })).data;
export const findFundraiserById = async (id: string) =>
  (await axios.get(`${FUNDRAISERS_API}/${id}`)).data;
export const findCurrentFundraiser = async () =>
  (await axios.get(`${FUNDRAISERS_API}/current`)).data;
export const findFundraiserByTitle = async (title: string) =>
  (await axios.get(`${FUNDRAISERS_API}/title/${encodeURIComponent(title)}`))
    .data;
export const findDonations = async (params: any = {}) =>
  (await axios.get(`${HTTP_SERVER}/api/donations`, { params })).data;

// products
export const findProducts = async () => (await axios.get(PRODUCTS_API)).data;
export const findProductById = async (productId: string) =>
  (await axios.get(`${PRODUCTS_API}/${productId}`)).data;
export const createProduct = async (product: any) =>
  (await axios.post(PRODUCTS_API, product)).data;
