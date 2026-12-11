import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardDescription,
  CardTitle,
  CardFooter,
  CardContent,
} from "@/components/ui/card";
import { Service } from "@/lib/type";
import Image from "next/image";
import Link from "next/link";
// import Heart from '@/assets/svg/heart'

type IService = {
  service: Service;
};

const ServiceCard = ({ service }: IService) => {
   return (
    <div className="rounded-xl  overflow-hidden shadow-lg">
      <div className="relative flex h-60 items-center justify-center">
        <Image
          src={service.image as string}
          alt={service.title}
          // width={400}
          // height={400}
          fill={true}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <Card className="ring-0 ">
        <CardHeader>
          <CardTitle>{service.title}</CardTitle>
          <CardDescription className="flex items-center gap-2">
            <Badge variant="outline" className="rounded-sm">
              EU38
            </Badge>
            <Badge variant="outline" className="rounded-sm">
              Black and White
            </Badge>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>{service.description}</p>
        </CardContent>
        <CardFooter className="justify-between gap-3 max-sm:flex-col max-sm:items-stretch">
          <div className="flex flex-col">
            <span className="text-sm font-medium uppercase">Price</span>
            <span className="text-xl font-semibold">{service.price} ৳</span>
          </div>
          <Link href={`/technicians/${service.technicianId}?serviceId=${service.id}`}>
            <Button size="lg">View</Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ServiceCard;
