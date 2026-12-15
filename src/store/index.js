import { legacy_createStore as createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { createLogger } from 'redux-logger';

// T01: middleware and Provider foundation. Business actions belong to T09.
const initialClient = { user: null, addressList: [], creditCards: [], roles: [], theme: 'light', language: 'en' };
const initialProduct = { categories: [], productList: [], total: 0, limit: 25, offset: 0, filter: '', fetchState: 'NOT_FETCHED' };
const initialShoppingCart = { cart: [], payment: null, address: null };

export const rootReducer = combineReducers({
  client: (state = initialClient) => state,
  product: (state = initialProduct) => state,
  shoppingCart: (state = initialShoppingCart) => state,
});

const middleware = [thunk];
if (import.meta.env.DEV) middleware.push(createLogger({ collapsed: true }));
export const store = createStore(rootReducer, applyMiddleware(...middleware));
