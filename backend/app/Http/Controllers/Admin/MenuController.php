<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Menu;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class MenuController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    //filled: parametre boş olmayan şekilde gödnerilmiş mi, has: parametre gönderilmş mi?
    public function index(Request $request)
    {

        $query = Menu::query();

        if ($request->filled('search')) {
            $query->where('title', 'LIKE', '%' . $request->query('search') . '%');
        }
        if ($request->filled('status')) {
            $query->where('status', $request->query('status'));
        }
        if ($request->filled('menuType')) {
            if ($request->query('menuType') === 'main') $query->whereNull('parent_id');
            else if ($request->query('menuType') === 'sub') $query->whereNotNull('parent_id');
        }

        $menus = $query->get();

        return response()->json(['menus' => $menus], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {

        $validated = $request->validate([
            'title' => 'required|string',
            'url' => 'required|string',
            'icon' => 'nullable |string',
            'parent_id' => 'nullable|integer|exists:menus,id',
            'sort_order' => 'nullable|integer',
            'status' => 'nullable|boolean',
        ]);
        try {
            $menu = Menu::create($validated);

            return response()->json(
                ['message' => 'Menu item created!', 'menu' => $menu],
                201
            );
        } catch (\Throwable $e) {
            report($e);

            return response()->json([
                'message' => 'An unexpected error occurred while menu item added'
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $menu = Menu::where('id', $id)->first();

        if (!$menu) {
            return response()->json(['message' => 'Menu not found'], 404);
        }

        return response()->json(['menu' => $menu], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $menu = Menu::where('id', $id)
            ->first();

        if (!$menu) {
            return response()->json(['message' => 'menu not found!'], 404);
        }

        $validated = $request->validate([
            'title' => 'required|string',
            'url' => 'required|string',
            'icon' => 'nullable|string',
            'parent_id' => 'nullable|integer|exists:menus,id',
            'sort_order' => 'nullable|integer',
            'status' => 'boolean',
        ]);

        try {
            $update = $menu->update($validated);

            //!$menu->wasChange()
            if (!$update) {
                return response()->json(['message' => 'Menu item could not update'], 500);
            }

            return response()->json(['message' => 'Menu item updated!', 'menu' => $menu], 200);
        } catch (\Throwable $e) {
            report($e);

            return response()->json([
                'message' => 'An unexpected error occurred'
            ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $menu = Menu::where('id', $id)
            ->first();

        if (!$menu) {
            return response()->json(['message' => 'menu not found!'], 404);
        }

        // $this->authorize('delete', $menu);

        $delete = $menu->delete();

        if (!$delete) {
            return response()->json(['message' => 'Menu could not be deleted'], 500);
        }

        return response()->json(['message' => 'Menu deleted'], 200);
    }
}
