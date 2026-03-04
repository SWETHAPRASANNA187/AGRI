import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Upload,
  Calendar,
  Loader2,
  CheckCircle,
  Edit,
  Trash2,
  X,
  Clock,
  RefreshCw,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";

interface Product {
  id: string;
  productName: string;
  quantity: string;
  breed: string;
  expiryDate: string;
  isOrganic: boolean;
  image: string | null;
  status: "active" | "expired";
}

export default function FarmerProductUpload() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showRenewDialog, setShowRenewDialog] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [productToRenew, setProductToRenew] = useState<Product | null>(null);
  const [renewLoading, setRenewLoading] = useState(false);
  const [renewSuccess, setRenewSuccess] = useState(false);
  const [newExpiryDate, setNewExpiryDate] = useState("");
  const [renewError, setRenewError] = useState("");
  const [productImage, setProductImage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    productName: "",
    quantity: "",
    breed: "",
    expiryDate: "",
    isOrganic: true,
  });

  // Mock products data
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      productName: "Organic Tomatoes",
      quantity: "50 kg",
      breed: "Desi",
      expiryDate: "2026-03-10",
      isOrganic: true,
      image: null,
      status: "active",
    },
    {
      id: "2",
      productName: "Fresh Milk",
      quantity: "20 liters",
      breed: "Jersey",
      expiryDate: "2026-03-02",
      isOrganic: true,
      image: null,
      status: "active",
    },
    {
      id: "3",
      productName: "Rice",
      quantity: "100 kg",
      breed: "Basmati",
      expiryDate: "2026-02-28",
      isOrganic: false,
      image: null,
      status: "expired",
    },
  ]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setProductImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate product upload
    setTimeout(() => {
      const newProduct: Product = {
        id: Date.now().toString(),
        ...formData,
        image: productImage,
        status: "active",
      };
      setProducts([newProduct, ...products]);
      setIsLoading(false);
      setShowSuccess(true);

      // Reset form
      setFormData({
        productName: "",
        quantity: "",
        breed: "",
        expiryDate: "",
        isOrganic: true,
      });
      setProductImage(null);

      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }, 1500);
  };

  const handleDeleteProduct = () => {
    if (productToDelete) {
      setProducts(products.filter((p) => p.id !== productToDelete));
      setShowDeleteDialog(false);
      setProductToDelete(null);
    }
  };

  const handleRenewProduct = () => {
    if (productToRenew && newExpiryDate) {
      setRenewLoading(true);
      setTimeout(() => {
        const updatedProduct: Product = {
          ...productToRenew,
          expiryDate: newExpiryDate,
          status: "active",
        };
        setProducts(
          products.map((p) => (p.id === productToRenew.id ? updatedProduct : p))
        );
        setRenewLoading(false);
        setRenewSuccess(true);
        setShowRenewDialog(false);
        setProductToRenew(null);
        setNewExpiryDate("");

        // Hide success message after 3 seconds
        setTimeout(() => {
          setRenewSuccess(false);
        }, 3000);
      }, 1500);
    } else {
      setRenewError("Please select a new expiry date.");
    }
  };

  const getDaysUntilExpiry = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const isFormValid =
    productImage &&
    formData.productName.trim() &&
    formData.quantity.trim() &&
    formData.expiryDate;

  const activeProducts = products.filter((p) => p.status === "active");
  const expiredProducts = products.filter((p) => p.status === "expired");

  return (
    <div className="min-h-screen bg-green-50 pb-6">
      {/* Header */}
      <div className="bg-green-600 text-white px-4 py-4 flex items-center gap-3 sticky top-0 z-10 shadow-md">
        <button onClick={() => navigate(-1)} className="p-1">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold">My Products</h1>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="mx-6 mt-6 bg-green-50 border-2 border-green-300 rounded-2xl p-4 animate-slide-down">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            <div>
              <p className="font-semibold text-green-800">Product Added!</p>
              <p className="text-sm text-green-600">
                Your product is now visible to customers
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Renew Success Toast */}
      {renewSuccess && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-slide-down">
          <div className="bg-green-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            <span>Product renewed successfully</span>
          </div>
        </div>
      )}

      <div className="px-6 pt-6 max-w-2xl mx-auto">
        <Tabs defaultValue="add" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white rounded-2xl p-1 shadow-md">
            <TabsTrigger value="add" className="rounded-xl">
              Add New
            </TabsTrigger>
            <TabsTrigger value="active" className="rounded-xl">
              Active ({activeProducts.length})
            </TabsTrigger>
            <TabsTrigger value="inactive" className="rounded-xl">
              Expired ({expiredProducts.length})
            </TabsTrigger>
          </TabsList>

          {/* Add New Product */}
          <TabsContent value="add">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-white rounded-3xl shadow-lg p-6 space-y-6">
                {/* Upload Photo */}
                <div className="space-y-2">
                  <Label className="text-green-800">Product Photo *</Label>
                  {productImage ? (
                    <div className="relative">
                      <img
                        src={productImage}
                        alt="Product"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <button
                        type="button"
                        onClick={() => setProductImage(null)}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="border-2 border-dashed border-green-300 rounded-xl p-8 flex flex-col items-center justify-center hover:border-green-500 transition-colors cursor-pointer">
                      <Upload className="w-12 h-12 text-green-500 mb-2" />
                      <p className="text-green-700 text-center">
                        Tap to upload photo
                      </p>
                      <p className="text-sm text-green-600 mt-1">
                        PNG, JPG up to 5MB
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                {/* Product Name */}
                <div className="space-y-2">
                  <Label htmlFor="productName" className="text-green-800">
                    Product Name *
                  </Label>
                  <Input
                    id="productName"
                    value={formData.productName}
                    onChange={(e) =>
                      setFormData({ ...formData, productName: e.target.value })
                    }
                    placeholder="e.g., Tomatoes, Rice, Milk"
                    className="rounded-xl border-green-200"
                    required
                  />
                </div>

                {/* Quantity */}
                <div className="space-y-2">
                  <Label htmlFor="quantity" className="text-green-800">
                    Quantity Available *
                  </Label>
                  <Input
                    id="quantity"
                    value={formData.quantity}
                    onChange={(e) =>
                      setFormData({ ...formData, quantity: e.target.value })
                    }
                    placeholder="e.g., 10 kg, 5 liters"
                    className="rounded-xl border-green-200"
                    required
                  />
                </div>

                {/* Organic Toggle */}
                <div className="flex items-center justify-between bg-green-50 p-4 rounded-xl">
                  <div>
                    <Label htmlFor="organic" className="text-green-800">
                      Organic Product
                    </Label>
                    <p className="text-sm text-green-600">
                      Is this product organic?
                    </p>
                  </div>
                  <Switch
                    id="organic"
                    checked={formData.isOrganic}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, isOrganic: checked })
                    }
                  />
                </div>

                {/* Breed (Optional) */}
                <div className="space-y-2">
                  <Label htmlFor="breed" className="text-green-800">
                    Breed / Variety (Optional)
                  </Label>
                  <Input
                    id="breed"
                    value={formData.breed}
                    onChange={(e) =>
                      setFormData({ ...formData, breed: e.target.value })
                    }
                    placeholder="e.g., Desi, Basmati"
                    className="rounded-xl border-green-200"
                  />
                </div>

                {/* Expiry Date */}
                <div className="space-y-2">
                  <Label htmlFor="expiryDate" className="text-green-800">
                    Expiry Date *
                  </Label>
                  <div className="relative">
                    <Input
                      id="expiryDate"
                      type="date"
                      value={formData.expiryDate}
                      onChange={(e) =>
                        setFormData({ ...formData, expiryDate: e.target.value })
                      }
                      min={new Date().toISOString().split("T")[0]}
                      className="rounded-xl border-green-200 pr-10"
                      required
                    />
                    <Calendar className="w-5 h-5 text-green-600 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
                    <p className="text-sm text-blue-800">
                      📢 You'll get a notification 24 hours before expiry. Product will auto-hide after expiry date.
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={!isFormValid || isLoading}
                  className="w-full py-6 bg-green-600 hover:bg-green-700 text-white rounded-xl text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Adding Product...
                    </span>
                  ) : (
                    "Add Product"
                  )}
                </Button>
              </div>
            </form>
          </TabsContent>

          {/* Active Products */}
          <TabsContent value="active">
            <div className="space-y-3">
              {activeProducts.length === 0 ? (
                <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Upload className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-green-800 mb-2">
                    No Active Products
                  </h3>
                  <p className="text-green-600 mb-4">
                    Add your first product to start selling
                  </p>
                </div>
              ) : (
                activeProducts.map((product) => {
                  const daysUntilExpiry = getDaysUntilExpiry(product.expiryDate);
                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-2xl shadow-md p-4"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="font-semibold text-green-800 mb-1">
                            {product.productName}
                          </h3>
                          <p className="text-sm text-green-600">
                            {product.quantity}
                          </p>
                          {product.breed && (
                            <p className="text-xs text-green-500">
                              {product.breed}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 bg-green-100 rounded-lg hover:bg-green-200 transition-colors">
                            <Edit className="w-4 h-4 text-green-600" />
                          </button>
                          <button
                            onClick={() => {
                              setProductToDelete(product.id);
                              setShowDeleteDialog(true);
                            }}
                            className="p-2 bg-red-100 rounded-lg hover:bg-red-200 transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                          {product.isOrganic && (
                            <Badge className="bg-green-600 text-white text-xs">
                              Organic
                            </Badge>
                          )}
                          <Badge
                            className={`text-xs ${
                              daysUntilExpiry <= 1
                                ? "bg-red-100 text-red-700"
                                : daysUntilExpiry <= 3
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            <Clock className="w-3 h-3 mr-1" />
                            {daysUntilExpiry} days left
                          </Badge>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </TabsContent>

          {/* Expired Products */}
          <TabsContent value="inactive">
            <div className="space-y-3">
              {expiredProducts.length === 0 ? (
                <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
                  <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-gray-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-green-800 mb-2">
                    No Expired Products
                  </h3>
                  <p className="text-green-600">All your products are active</p>
                </div>
              ) : (
                expiredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl shadow-md p-4 opacity-60"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 mb-1">
                          {product.productName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {product.quantity}
                        </p>
                      </div>
                      <Badge className="bg-gray-600 text-white">Expired</Badge>
                    </div>
                    <Button
                      size="sm"
                      className="w-full bg-green-600 hover:bg-green-700 rounded-xl"
                      onClick={() => {
                        setProductToRenew(product);
                        setShowRenewDialog(true);
                      }}
                    >
                      Renew Product
                    </Button>
                  </div>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Product?</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this product? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handleDeleteProduct}
              className="bg-red-600 hover:bg-red-700 rounded-xl"
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Renew Product Dialog */}
      <Dialog open={showRenewDialog} onOpenChange={setShowRenewDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Renew Product</DialogTitle>
            <DialogDescription>
              Enter a new expiry date to renew this product.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="relative">
              <Input
                type="date"
                value={newExpiryDate}
                onChange={(e) => setNewExpiryDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="rounded-xl border-green-200 pr-10"
                required
              />
              <Calendar className="w-5 h-5 text-green-600 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            {renewError && (
              <p className="text-sm text-red-500">{renewError}</p>
            )}
          </div>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button
              variant="outline"
              onClick={() => setShowRenewDialog(false)}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handleRenewProduct}
              className="bg-green-600 hover:bg-green-700 rounded-xl"
              disabled={renewLoading}
            >
              {renewLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Renewing...
                </span>
              ) : (
                "Renew"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}