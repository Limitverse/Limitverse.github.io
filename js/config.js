/* Public connection settings. The anon/publishable key is MEANT to be public:
   what visitors can do is limited by Row Level Security rules in the database
   (supabase/schema.sql). Never put the service_role/secret key here. */
window.PORTFOLIO_CONFIG = {
  supabaseUrl: "",
  supabaseKey: "",
  githubUser: "Limitverse",
};
