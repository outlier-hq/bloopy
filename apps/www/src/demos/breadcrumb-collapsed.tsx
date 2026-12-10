import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";
import { toast } from "@/components/ui/toast";

const hidden = ["Spanish", "Unit 2", "Food and drink"];

export const Demo = () => (
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#courses">Courses</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <Menu>
          <MenuTrigger asChild>
            <BreadcrumbEllipsis />
          </MenuTrigger>
          <MenuContent>
            {hidden.map((page) => (
              <MenuItem
                key={page}
                onClick={() => {
                  toast({ title: `Opening ${page}` });
                }}
              >
                {page}
              </MenuItem>
            ))}
          </MenuContent>
        </Menu>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="#lesson-3">Lesson 3</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Ordering a coffee</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
);
