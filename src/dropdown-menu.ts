import { IDropdownMenuItem } from "@cod-network/ui-kit";
import { ChPerson } from "@kalimahapps/vue-icons";

export const dropdownMenu: IDropdownMenuItem[] = [
    {
        id: "profile",
        title: "My Profile",
        type: "route",
        icon: ChPerson,
        route: "products.list"
    }
];
