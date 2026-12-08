
export type MarketplaceCategory = {
  id: string;
  name: string;
  slug: string;
};

export type MarketplaceProduct = {
  id: string;
  title: string;
  description: string;
  product_type: "physical" | "digital";
  price: number;
  currency: string;
  country: string | null;
  image_urls: string[];
  category_id: string | null;
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

async function readPublicTable<T>(
  table: string,
  query: string
): Promise<T[]> {
  if (!supabaseUrl || !supabasePublishableKey) {
    return [];
  }

  try {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/${table}?${query}`,
      {
        headers: {
          apikey: supabasePublishableKey,
          Authorization: `Bearer ${supabasePublishableKey}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error(
        `Supabase read failed for ${table}: ${response.status}`
      );
      return [];
    }

    return (await response.json()) as T[];
  } catch (error) {
    console.error(`Supabase connection failed for ${table}:`, error);
    return [];
  }
}

export function getMarketplaceCategories() {
  return readPublicTable<MarketplaceCategory>(
    "categories",
    "select=id,name,slug&order=name.asc"
  );
}

export function getApprovedProducts() {
  return readPublicTable<MarketplaceProduct>(
    "products",
    "select=id,title,description,product_type,price,currency,country,image_urls,category_id&status=eq.approved&is_active=eq.true&order=created_at.desc&limit=8"
  );
}
