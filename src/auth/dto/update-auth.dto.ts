import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsArray, IsNumber, IsOptional, IsString } from 'class-validator';

export class UbDepartmentDto {
    @IsNumber()
    id: number;
    @IsString()
    department?: string;
}

export class UbProvinceDto {
    @IsNumber()
    id: number;
    @IsString()
    province?: string;
}

export class UbDistrictDto {
    @IsNumber()
    id: number;
    @IsString()
    district?: string;
}

export class UpdateMetaDto {
    @IsOptional()
    @IsString()
    phone?: string;

    @IsOptional()
    @IsArray()
    @ArrayNotEmpty()
    @IsString({ each: true })
    rol?: string[];

    @IsOptional()
    @Type(() => UbDepartmentDto)
    ubdepartment?: UbDepartmentDto;

    @IsOptional()
    @Type(() => UbProvinceDto)
    ubprovince?: UbProvinceDto;

    @IsOptional()
    @Type(() => UbDistrictDto)
    ubdistrict?: UbDistrictDto;
}


