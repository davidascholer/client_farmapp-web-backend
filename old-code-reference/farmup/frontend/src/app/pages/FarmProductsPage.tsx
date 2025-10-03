import { SignInMessage } from "../components/SignInMessage";
// import useAppToast from "@/app/utils/hooks/useAppToast";
import { useAppDispatch, useAppSelector } from "@/state/hooks";
import PageContainer from "../components/PageContainer";
import FarmProductForm from "../components/farm-form/components/FarmProductForm";
import { FarmProductClientType, FarmProfileTypeFarmView } from "@/shared/types";
import { verifyUserSession } from "../api/util/util";
// import { Button } from "@/ui/components/button/Button";
import { useNavigate } from "react-router-dom";
import paths from "../router/paths";
import {
  addProductToFarm,
  deleteProductFromFarm,
} from "../api/controller/farmApi";
import useAppToast from "../utils/hooks/useAppToast";
import { deleteProduct, setNewProduct } from "@/state/services/farmSlice";

export default function FarmProductsPage() {
  const user = useAppSelector((state) => state.user);
  const farm: FarmProfileTypeFarmView = useAppSelector((state) => state.farm);
  const navigate = useNavigate();
  const appToast = useAppToast();
  const dispatch = useAppDispatch();

  const addProduct = async (data: FarmProductClientType) => {
    const sessionResponse = await verifyUserSession();
    if (!sessionResponse || "error" in sessionResponse) {
      return navigate(paths.auth.root, { replace: true });
    }

    const authToken = sessionResponse.authToken;

    const createdProduct: FarmProductClientType = {
      product_name: data.product_name,
      price_per_unit: data.price_per_unit,
      quantity_in_stock: data.quantity_in_stock,
      unit: data.unit,
    };

    const addProductResponse = await addProductToFarm({
      authToken: authToken,
      product_name: createdProduct.product_name,
      price_per_unit: createdProduct.price_per_unit,
      quantity_in_stock: createdProduct.quantity_in_stock,
      unit: createdProduct.unit,
    });

    if (!addProductResponse.ok) {
      appToast("error Error creating product");
      console.error("Error creating product:", addProductResponse.error);
      return;
    }

    appToast("success Product created successfully");
    dispatch(setNewProduct(createdProduct));
  };

  const removeProduct = async (data: FarmProductClientType) => {

    if(data.quantity_in_stock > 0) {
      appToast("error Please set the quantity to 0 before removing the product");
      return;
    }
    const sessionResponse = await verifyUserSession();
    if (!sessionResponse || "error" in sessionResponse) {
      return navigate(paths.auth.root, { replace: true });
    }

    const authToken = sessionResponse.authToken;

    const removeProductResponse = await deleteProductFromFarm({
      authToken: authToken,
      product_name: data.product_name,
    });

    if (!removeProductResponse.ok) {
      appToast("error Error removing product");
      console.error("Error creating product:", removeProductResponse.error);
      return;
    }

    appToast("success Product removed successfully");
    dispatch(deleteProduct(data));
  };

  return (
    <PageContainer>
      {user.signedIn ? (
        <div className="w-full py-4 px-8 ">
          <FarmProductForm
            handleParentAddSubmit={addProduct}
            handleParentRemoveSubmit={removeProduct}
            farmProducts={farm.products}
          />
        </div>
      ) : (
        <SignInMessage />
      )}
    </PageContainer>
  );
}
