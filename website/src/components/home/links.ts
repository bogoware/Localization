/** Where the home leads. */
export const INSTALL = 'dotnet add package Bogoware.Localization';
export const INSTALL_ASPNETCORE = 'dotnet add package Bogoware.Localization.AspNetCore';
export const NUGET_URL = 'https://www.nuget.org/packages/Bogoware.Localization';

/** A page of this site, from its path below the base. */
export const urlOf = (path: string): string => import.meta.env.BASE_URL.replace(/\/?$/, '/') + path;
