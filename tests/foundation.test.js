import { describe, expect, it } from 'vitest';
import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { rootReducer } from '../src/store/index.js';
import { api, setAuthorization } from '../src/services/api.js';

describe('T01 application foundation', () => {
  it('creates the three state domains without putting sample products in application state', () => {
    const state = createStore(rootReducer).getState();
    expect(state.client.user).toBeNull();
    expect(state.product.fetchState).toBe('NOT_FETCHED');
    expect(state.product.productList).toEqual([]);
    expect(state.shoppingCart.cart).toEqual([]);
  });
  it('runs a thunk against the configured reducer', async () => {
    const store = createStore(rootReducer, applyMiddleware(thunk));
    const result = await store.dispatch(async (_dispatch, getState) => getState().product.limit);
    expect(result).toBe(25);
  });
  it('uses the assignment API and its raw Authorization token contract', () => {
    expect(api.defaults.baseURL).toBe('https://workintech-fe-ecommerce.onrender.com');
    setAuthorization('local-test-token');
    expect(api.defaults.headers.common.Authorization).toBe('local-test-token');
    setAuthorization(null);
    expect(api.defaults.headers.common.Authorization).toBeUndefined();
  });
});
