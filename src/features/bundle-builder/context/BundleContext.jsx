import { createContext, useEffect, useMemo, useReducer } from "react";
import { initialBundle } from "../data/initialBundle";
import { loadBundle, saveBundle } from "../../../services/storageService";

export const BundleContext = createContext(null);

function bundleReducer(state, action) {
  switch (action.type) {
    case "SET_QUANTITY": {
      const { productId, quantity } = action.payload;
      const nextQuantity = Math.max(0, quantity);
      const selections = { ...state.selections };
      if (nextQuantity === 0) delete selections[productId];
      else selections[productId] = { quantity: nextQuantity };
      return { ...state, selections };
    }

    case "SET_VARIANT_QUANTITY": {
      const { productId, variantId, quantity } = action.payload;
      const nextQuantity = Math.max(0, quantity);
      const currentVariants = { ...(state.selections[productId]?.variants ?? {}) };

      if (nextQuantity === 0) delete currentVariants[variantId];
      else currentVariants[variantId] = nextQuantity;

      const selections = { ...state.selections };
      if (Object.keys(currentVariants).length === 0) delete selections[productId];
      else selections[productId] = { variants: currentVariants };

      return { ...state, selections };
    }

    case "SET_ACTIVE_STEP":
      return { ...state, activeStep: action.payload };

    case "RESTORE_BUNDLE":
      return {
        activeStep: action.payload.activeStep ?? initialBundle.activeStep,
        selections: action.payload.selections ?? initialBundle.selections
      };

    case "RESET_BUNDLE":
      return initialBundle;

    default:
      return state;
  }
}

function getInitialState() {
  const saved = loadBundle();
  return saved ? { ...initialBundle, ...saved } : initialBundle;
}

export function BundleProvider({ children }) {
  const [state, dispatch] = useReducer(bundleReducer, undefined, getInitialState);

  useEffect(() => {
    const saved = loadBundle();
    if (saved) saveBundle(state);
  }, [state]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <BundleContext.Provider value={value}>{children}</BundleContext.Provider>;
}