import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface InterpretationResult {
  coverage: string;
  waiting: string;
  exclusions: string[];
  highlights: string[];
  premium: string;
  term: string;
  notes: string;
}

export async function saveInterpretation(
  productId: string,
  content: string,
  result: InterpretationResult
): Promise<void> {
  if (!supabaseUrl || !supabaseAnonKey) {
    console.warn("Supabase not configured, skipping save");
    return;
  }

  const { error } = await supabase.from("interpretations").insert({
    product_id: productId,
    original_content: content,
    result: result,
    created_at: new Date().toISOString(),
  });

  if (error) {
    console.error("Failed to save interpretation:", error);
  }
}
