/* Sip and Chill Cafe — public Supabase configuration.
   ANON key only. RLS protects writes. Never put a service/secret key here.
   Customer auth uses this same client; sessions are saved in browser storage
   under the "sipchill_auth" key. Mobile numbers map to
   <10-digit-mobile>@sipandchill.in Auth identities (no real email is used). */
window.SIP_CHILL_SUPABASE = {
  url: "https://lqepjgguwhvnimfsgint.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxxZXBqZ2d1d2h2bmltZnNnaW50Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NTgyODEsImV4cCI6MjExMTQzNDI4MX0.vFLCn3_yi4tHvrM1FrWngAArO-srfem9cSt-JstsSNY"
};
