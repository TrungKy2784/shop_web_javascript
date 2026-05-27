export const ADD = (item) => ({
    type: 'ADD_TO_CART',
    payload: item
});

export const REMOVE = (item) => ({
    type: 'REMOVE_FROM_CART',
    payload: item
});

export const CLEAR = () => {
    return {
        type: 'CLEAR'
    };
};

export const TOTAL = () => ({ 
    type: 'TOTAL_CART',
    payload: ''
});