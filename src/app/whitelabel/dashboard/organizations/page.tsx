import { redirect } from "next/navigation";

export default function OrganizationsRoot() {
    redirect("/whitelabel/dashboard/organizations/list");
}
