<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('institutions', function (Blueprint $table) {
            $table->string('brand_name_en', 100)->nullable()->after('name_bn');
            $table->string('brand_name_bn', 100)->nullable()->after('brand_name_en');
        });

        DB::table('institutions')
            ->whereNull('brand_name_en')
            ->update([
                'brand_name_en' => 'Pathshala SMS',
                'brand_name_bn' => 'পাঠশালা এসএমএস',
            ]);
    }

    public function down(): void
    {
        Schema::table('institutions', function (Blueprint $table) {
            $table->dropColumn(['brand_name_en', 'brand_name_bn']);
        });
    }
};
