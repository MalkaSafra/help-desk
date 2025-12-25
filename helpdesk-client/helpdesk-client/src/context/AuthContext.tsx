import { createContext, useReducer, type ReactNode } from "react";
import { type User } from "../types/index";
import { type Ticket  } from "../types/index";

interface State{
    user: User | null, token: string | null, isLoading: boolean
}
const initialState: State = {
    user: null,
    token: localStorage.getItem('token') || null,
   
    isLoading: false
}
type Action = 

| { type: 'LOGIN', payload: { user: User, token: string } }
| { type: 'LOGOUT' } 

| { type: 'SET_LOADING', payload: boolean };

const authReducer = (state: State, action: Action): State => {
    switch (action.type) {
        case 'LOGIN':
            localStorage.setItem('token', action.payload.token);
            return {
                ...state,
                user: action.payload.user,
                token: action.payload.token
            };
        case 'LOGOUT':
            localStorage.removeItem('token');
            return {
                ...state,
                user: null,
                token: null
            };
      
        case 'SET_LOADING':
            return {
                ...state,
                isLoading: action.payload
            };
        default:
            return state;
    }
};

export const GlobalContext = createContext<{ state: State, dispatch: React.Dispatch<Action> } | null>(null);

const GlobalProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);
    return (
        <GlobalContext.Provider value={{ state, dispatch }}>
            {children}
        </GlobalContext.Provider>
    );
};

export default GlobalProvider;
