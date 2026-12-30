import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AdminCompaniesPage } from "../pages/AdminCompaniesPage";
import { getAdminCompanies, updateCompanyStatus } from "../api/adminApi";
const auth=vi.hoisted(()=>({currentTenant:{role:"sub_admin"}}));
vi.mock("../../auth/context/AuthContext",()=>({useAuthContext:()=>auth}));
vi.mock("../../../app/providers/I18nProvider",()=>({useI18n:()=>({translate:(k:string)=>k})}));
vi.mock("../api/adminApi",()=>({getAdminCompanies:vi.fn(),updateCompanyStatus:vi.fn()}));
beforeEach(()=>{vi.resetAllMocks();auth.currentTenant.role="sub_admin";vi.mocked(getAdminCompanies).mockResolvedValue([{id:"synthetic",name:"Metadata company",status:"active",created_at:"2026-12-30",member_count:3}] as never);});
describe("company metadata permissions",()=>{
 it("Sub Admin can inspect metadata without mutation controls",async()=>{render(<AdminCompaniesPage/>);fireEvent.click(await screen.findByText("Metadata company"));expect(screen.queryByRole("button",{name:"Bloklash"})).toBeNull();expect(screen.queryByRole("button",{name:"To'xtatish"})).toBeNull();expect(updateCompanyStatus).not.toHaveBeenCalled();});
 it("Super Admin retains the existing guarded status workflow",async()=>{auth.currentTenant.role="super_admin";render(<AdminCompaniesPage/>);fireEvent.click(await screen.findByText("Metadata company"));expect(screen.getByRole("button",{name:"Bloklash"})).toBeInTheDocument();expect(screen.getByRole("button",{name:"To'xtatish"})).toBeInTheDocument();expect(updateCompanyStatus).not.toHaveBeenCalled();});
});
