import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://podjjbzkyabssnskytsp.supabase.co";
const supabaseKey = "sb_publishable_DY4Smm9WduGGf0RvT15Kvw_k-6XVsWd";

export const supabase = createClient(supabaseUrl, supabaseKey);