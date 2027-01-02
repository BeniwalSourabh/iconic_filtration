import type { Metadata } from "next";
import { EngineeringHub } from "@/components/v2/engineering-hub";
export const metadata:Metadata={title:"Engineering tools and product selection",description:"Compare catalogue products, calculate RO recovery, explore filtration and request a multi-product quote.",alternates:{canonical:"/engineering"}};
export default function EngineeringPage(){return <EngineeringHub/>}
