<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Cviebrock\EloquentSluggable\Sluggable;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Menu extends Model
{
    use HasFactory;
    // use Sluggable;

    protected $guarded = ['id', 'created_at', 'updated_at'];

    // public function sluggable(): array
    // {
    //     return [
    //         'slug' => [
    //             'source' => ['title','name']
    //         ]
    //     ];
    // }

    public function roles(): BelongsToMany
    {
        return $this->belongsToMany(Role::class);
    }
}
