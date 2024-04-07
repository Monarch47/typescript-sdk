// {filename}
interface OrderDetails {{
    id: string;
    name: string;
    createdAt: Date;
    priority: boolean;
}}

export const transformResponse = (value: ConfigOptions): boolean => {{
    console.log(`Processing: ${{value.name}}`);
    return null;
}};
