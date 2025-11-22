import { dodopayments } from "@/app/shared/lib/dodo-payments";
import { APIError } from "dodopayments";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";


// validate the request with zod
const validator = z.object({
    email: z.string().email(),
    productId: z.string(),
})


export const POST = async (request: NextRequest) => {
    const body = await request.json();
    const parser = validator.safeParse(body);

    if (parser.success) {
        const { email, productId } = parser.data
        try {
            const payment = await dodopayments.payments.create({
                billing: {
                    city: "",
                    country: "IN",
                    state: "",
                    street: "",
                    zipcode: "",
                },
                customer: {
                    email: email,
                    name: ""
                },
                payment_link: true,
                return_url:process.env.DODO_PAYMENT_RETURN_URL,
                product_cart: [{product_id:productId, quantity:1}]
            });
            return NextResponse.json(payment, {status:200})
        } catch (e) {
            const dodopaymentsError = e as APIError
            return NextResponse.json(dodopaymentsError.message, { status: dodopaymentsError.status })
        }
    } else {
        return NextResponse.json(parser.error, { status: 4000 });
    }
}
